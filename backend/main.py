from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Any

app = FastAPI()

# Allow frontend (localhost:3000) to communicate with backend (localhost:8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PipelineRequest(BaseModel):
    nodes: List[dict] = []
    edges: List[dict] = []


def is_dag(nodes: List[dict], edges: List[dict]) -> bool:
    """
    Checks whether the given nodes and edges form a Directed Acyclic Graph (DAG).
    Uses Depth-First Search with three-color marking:
      - WHITE (0): not visited
      - GRAY (1): currently visiting (in current DFS path)
      - BLACK (2): fully visited

    If we encounter a GRAY node during DFS, we have found a cycle -> NOT a DAG.
    """
    # Build adjacency list from edges
    adj = {}
    # Collect all node IDs
    node_ids = set()
    for node in nodes:
        node_ids.add(node.get("id", ""))
    for node_id in node_ids:
        adj[node_id] = []

    for edge in edges:
        source = edge.get("source", "")
        target = edge.get("target", "")
        # Only include edges where both source and target are known nodes
        if source in adj and target in adj:
            adj[source].append(target)

    WHITE, GRAY, BLACK = 0, 1, 2
    color = {node_id: WHITE for node_id in node_ids}

    def dfs(node_id: str) -> bool:
        color[node_id] = GRAY
        for neighbor in adj.get(node_id, []):
            if neighbor not in color:
                continue  # skip nodes not in our pipeline
            if color[neighbor] == GRAY:
                return False  # cycle detected!
            if color[neighbor] == WHITE:
                if not dfs(neighbor):
                    return False
        color[node_id] = BLACK
        return True

    for node_id in node_ids:
        if color[node_id] == WHITE:
            if not dfs(node_id):
                return False
    return True


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: PipelineRequest):
    nodes = pipeline.nodes
    edges = pipeline.edges

    num_nodes = len(nodes)
    num_edges = len(edges)
    dag_result = is_dag(nodes, edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag_result,
    }
