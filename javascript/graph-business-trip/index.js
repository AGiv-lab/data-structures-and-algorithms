'use strict';

function businessTrip(graph, cities) {
  if (!graph || !Array.isArray(cities) || cities.length < 2) {
    return null;
  }

  let totalCost = 0;
  const vertices = graph.getVertices();

  for (let i = 0; i < cities.length - 1; i++) {
    const currentCity = vertices.find(
      vertex => vertex.value === cities[i]
    );

    if (!currentCity) {
      return null;
    }

    const neighbors = graph.getNeighbors(currentCity);

    const flight = neighbors.find(
      edge => edge.vertex.value === cities[i + 1]
    );

    if (!flight) {
      return null;
    }

    totalCost += flight.weight;
  }

  return totalCost;
}

module.exports = businessTrip;