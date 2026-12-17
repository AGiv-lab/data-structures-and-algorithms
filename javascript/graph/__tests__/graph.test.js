'use strict';

const { Vertex, Edge, Graph } = require('../index');

describe('Graph', () => {
  let graph;

  beforeEach(() => {
    graph = new Graph();
  });

  test('successfully adds a vertex', () => {
    const vertex = graph.addVertex('A');

    expect(vertex).toBeInstanceOf(Vertex);
    expect(vertex.value).toBe('A');
  });

  test('successfully adds an edge', () => {
    const a = graph.addVertex('A');
    const b = graph.addVertex('B');

    graph.addEdge(a, b);

    expect(graph.getNeighbors(a)[0].vertex).toBe(b);
  });

  test('returns all vertices', () => {
    const a = graph.addVertex('A');
    const b = graph.addVertex('B');

    expect(graph.getVertices()).toEqual([a, b]);
  });

  test('returns appropriate neighbors', () => {
    const a = graph.addVertex('A');
    const b = graph.addVertex('B');
    const c = graph.addVertex('C');

    graph.addEdge(a, b);
    graph.addEdge(a, c);

    const neighbors = graph.getNeighbors(a);

    expect(neighbors).toHaveLength(2);
    expect(neighbors[0].vertex).toBe(b);
    expect(neighbors[1].vertex).toBe(c);
  });

  test('returns neighbors with correct weights', () => {
    const a = graph.addVertex('A');
    const b = graph.addVertex('B');

    graph.addEdge(a, b, 10);

    expect(graph.getNeighbors(a)[0].weight).toBe(10);
  });

  test('returns the correct graph size', () => {
    graph.addVertex('A');
    graph.addVertex('B');

    expect(graph.size()).toBe(2);
  });

  test('supports a graph with one vertex and a self-loop', () => {
    const a = graph.addVertex('A');

    graph.addEdge(a, a, 5);

    expect(graph.size()).toBe(1);
    expect(graph.getNeighbors(a)[0].vertex).toBe(a);
    expect(graph.getNeighbors(a)[0].weight).toBe(5);
  });

  test('returns an empty collection for an empty graph', () => {
    expect(graph.getVertices()).toEqual([]);
    expect(graph.size()).toBe(0);
  });

  test('returns an empty collection for unknown neighbors', () => {
    const a = new Vertex('A');

    expect(graph.getNeighbors(a)).toEqual([]);
  });

  test('uses a default edge weight of zero', () => {
    const a = graph.addVertex('A');
    const b = graph.addVertex('B');

    graph.addEdge(a, b);

    expect(graph.getNeighbors(a)[0].weight).toBe(0);
  });

  test('throws an error when a vertex does not exist', () => {
    const a = graph.addVertex('A');
    const b = new Vertex('B');

    expect(() => graph.addEdge(a, b)).toThrow(
      'Both vertices must exist in the graph.'
    );
  });

  test('creates an edge with a default weight', () => {
    const vertex = new Vertex('A');
    const edge = new Edge(vertex);

    expect(edge.vertex).toBe(vertex);
    expect(edge.weight).toBe(0);
  });

});