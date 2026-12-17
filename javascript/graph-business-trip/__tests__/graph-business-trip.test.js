'use strict';

const { Graph } = require('../../graph');
const businessTrip = require('../index');

describe('Graph Business Trip', () => {
  let graph;

  beforeEach(() => {
    graph = new Graph();

    const pandora = graph.addVertex('Pandora');
    const arendelle = graph.addVertex('Arendelle');
    const metroville = graph.addVertex('Metroville');
    const naboo = graph.addVertex('Naboo');

    graph.addEdge(pandora, arendelle, 150);
    graph.addEdge(arendelle, pandora, 150);

    graph.addEdge(pandora, metroville, 82);
    graph.addEdge(metroville, pandora, 82);

    graph.addEdge(metroville, naboo, 73);
    graph.addEdge(naboo, metroville, 73);
  });

  test('returns the cost of a direct flight', () => {
    expect(
      businessTrip(graph, ['Pandora', 'Arendelle'])
    ).toBe(150);
  });

  test('returns the total cost of multiple flights', () => {
    expect(
      businessTrip(graph, ['Arendelle', 'Pandora', 'Metroville'])
    ).toBe(232);
  });

  test('returns null when no direct flight exists', () => {
    expect(
      businessTrip(graph, ['Pandora', 'Naboo'])
    ).toBeNull();
  });

  test('returns null when the starting city does not exist', () => {
    expect(
      businessTrip(graph, ['Portland', 'Pandora'])
    ).toBeNull();
  });

  test('returns null for an empty itinerary', () => {
    expect(businessTrip(graph, [])).toBeNull();
  });

  test('returns null for a single city', () => {
    expect(businessTrip(graph, ['Pandora'])).toBeNull();
  });

  test('returns null when a later flight is unavailable', () => {
    expect(
      businessTrip(graph, ['Arendelle', 'Pandora', 'Naboo'])
    ).toBeNull();
  });

  test('returns null when the graph is missing', () => {
    expect(
      businessTrip(null, ['Pandora', 'Arendelle'])
    ).toBeNull();
  });

  test('returns null when cities is not an array', () => {
    expect(businessTrip(graph, 'Pandora')).toBeNull();
  });

  test('correctly handles a zero-cost flight', () => {
    const a = graph.addVertex('A');
    const b = graph.addVertex('B');

    graph.addEdge(a, b, 0);

    expect(businessTrip(graph, ['A', 'B'])).toBe(0);
  });
});