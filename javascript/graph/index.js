'use strict';

class Vertex {
  constructor(value) {
    this.value = value;
  }
}

class Edge {
  constructor(vertex, weight = 0) {
    this.vertex = vertex;
    this.weight = weight;
  }
}

class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }

  addVertex(value) {
    const vertex = new Vertex(value);
    this.adjacencyList.set(vertex, []);
    return vertex;
  }

  addEdge(vertex1, vertex2, weight = 0) {
    if (!this.adjacencyList.has(vertex1) ||
      !this.adjacencyList.has(vertex2)) {
      throw new Error('Both vertices must exist in the graph.');
    }

    this.adjacencyList.get(vertex1).push(new Edge(vertex2, weight));
  }

  getVertices() {
    return Array.from(this.adjacencyList.keys());
  }

  getNeighbors(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      return [];
    }

    return this.adjacencyList.get(vertex);
  }

  size() {
    return this.adjacencyList.size;
  }
}

module.exports = { Vertex, Edge, Graph };