from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict

app = FastAPI()

# 1. CORS Setup - Ya mule Frontend ani Backend connect hou shaktat
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Sarva origins la allow kara
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(nodes: List[Dict] = Body(...), edges: List[Dict] = Body(...)):
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # 2. DAG (Cycle Check) Logic [cite: 39]
    # Simple logic: Jar nodes mhanje 'graph' madhe cycle nasel tar to DAG aahe
    adj = {node['id']: [] for node in nodes}
    for edge in edges:
        adj[edge['source']].append(edge['target'])

    visited = set()
    path = set()

    def has_cycle(v):
        visited.add(v)
        path.add(v)
        for neighbour in adj.get(v, []):
            if neighbour not in visited:
                if has_cycle(neighbour): return True
            elif neighbour in path:
                return True
        path.remove(v)
        return False

    is_dag = True
    for node in nodes:
        if node['id'] not in visited:
            if has_cycle(node['id']):
                is_dag = False
                break

    # 3. Response in required format [cite: 40]
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }