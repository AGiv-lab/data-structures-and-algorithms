
# Code Challenge 35: Graphs

## Challenge

Implement a graph data structure using an adjacency list.

## Approach and Efficiency

The graph uses a JavaScript Map to store vertices and their associated edges.

- Vertex: Stores a value.
- Edge: Stores a destination vertex and an optional weight.
- Graph: Manages vertices and their connections.

This implementation uses a directed graph, meaning edges connect vertices in one direction. The default edge weight is 0.

## API

| Method | Description |
|---|---|
| addVertex(value) | Adds and returns a new vertex. |
| addEdge(vertex1, vertex2, weight) | Connects two existing vertices. |
| getVertices() | Returns all vertices in the graph. |
| getNeighbors(vertex) | Returns outgoing edges and their weights. |
| size() | Returns the total number of vertices. |

## Big O Complexity

| Method | Time | Auxiliary Space |
|---|---|---|
| addVertex() | O(1) | O(1) |
| addEdge() | O(1) | O(1) |
| getVertices() | O(V) | O(V) |
| getNeighbors() | O(1) | O(1) |
| size() | O(1) | O(1) |

V represents the number of vertices.

The graph requires O(V + E) total storage, where E represents the number of edges.

Constant-time operations assume typical Map performance and amortized array insertion.

## Error Handling

- Both vertices must exist before adding an edge.
- Invalid edge connections throw a descriptive error.
- Unknown vertices return an empty neighbor collection.
- An empty graph returns an empty vertex collection and a size of 0.

## Testing

Run the following command from the javascript directory:

```bash
npm test -- graph/__tests__/graph.test.js
```

### Test Results

- Test suites passed: 1
- Tests passed: 12
- Tests failed: 0
- Statement coverage: 100%
- Branch coverage: 100%
- Function coverage: 100%
- Line coverage: 100%

All required assignment tests passed, including additional tests for empty graphs, default weights, self-loops, and error handling.

## Implementation

- [Graph Implementation](./index.js)
- [Jest Tests](./__tests__/graph.test.js)
