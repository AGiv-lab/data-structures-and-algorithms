# Code Challenge 37: Graph Business Trip

## Problem Domain

Given a graph representing airline routes and an array of city names,
determine whether a business trip is possible using direct flights
between each consecutive city.

If the trip is possible, return the total cost of all flights.
Otherwise, return null.

## Inputs

- A weighted graph representing cities and direct flights.
- An array of city names representing the travel itinerary.

## Output

- A number representing the total cost of the trip.
- null if any required direct flight is unavailable.

## Algorithm

1. Initialize the total cost to zero.
2. Locate the starting city in the graph.
3. Check whether the next city is a direct neighbor.
4. If no direct flight exists, return null.
5. Add the flight cost to the total.
6. Repeat for each consecutive pair of cities.
7. Return the total cost.

## Pseudocode

```text
FUNCTION businessTrip(graph, cities)

  SET totalCost to 0

  FOR each consecutive pair of cities

    FIND the starting vertex
    IF the vertex does not exist
      RETURN null

    GET the neighbors of the starting vertex

    FIND a direct flight to the next city

    IF no direct flight exists
      RETURN null

    ADD the flight weight to totalCost

  RETURN totalCost

END FUNCTION

## Whiteboard

### Example Visualization

```mermaid
graph LR
    A[Arendelle] -->|$150| B[Pandora]
    B -->|$82| C[Metroville]
    C -->|$73| D[Naboo]
```

### Successful Trip

Input: `['Arendelle', 'Pandora', 'Metroville']`

| Starting City | Destination | Flight Cost | Running Total |
|---|---|---:|---:|
| Arendelle | Pandora | $150 | $150 |
| Pandora | Metroville | $82 | $232 |

Output: `232`

### Unsuccessful Trip

Input: `['Pandora', 'Naboo']`

Pandora does not have a direct flight to Naboo in the test graph.

Output: `null`

## Approach and Efficiency

The algorithm iterates through consecutive pairs of cities
in the itinerary. It searches for the current vertex and
checks its neighboring vertices for a direct flight to
the next destination.

If a direct flight exists, its weight is added to the
running total. Otherwise, the function returns null.

### Big O

- Time: O(V + N × (V + D))
- Space: O(V)

Where:

- V represents the number of vertices in the graph.
- N represents the number of cities in the itinerary.
- D represents the maximum number of outgoing edges
  from a vertex.

The algorithm searches the vertex array and neighboring
edges for each consecutive pair of cities. Additional
space is required for the vertex array returned by
getVertices().

## Testing

Run the following command from the javascript directory:

```bash
npm test -- graph-business-trip
```

### Test Results

| Metric | Result |
|---|---:|
| Tests Passed | 10/10 |
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

### Combined Graph Testing

```bash
npm test -- graph
```

Both graph implementations passed all 22 tests with
100% coverage across all four categories.
```