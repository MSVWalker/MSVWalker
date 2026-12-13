"""Why shipping from the nearest warehouse first can backfire.

Run with python3 scripts/allocation.py. All locations, quantities and costs
are fictional. This deliberately small example enumerates feasible plans
so the optimum can be inspected without a solver.
"""
from itertools import product
from typing import NamedTuple


class Plan(NamedTuple):
    unfilled: int
    freight: int
    north_to_a: int
    north_to_b: int
    south_to_a: int
    south_to_b: int


def plans(north=8, south=8, order_a=8, order_b=8):
    """Ship whole pallets. North costs $1/$2 to A/B, South costs $3/$9."""
    if min(north, south, order_a, order_b) < 0:
        raise ValueError("Stock and orders must be nonnegative")
    for a, b in product(range(min(north, order_a) + 1),
                        range(min(north, order_b) + 1)):
        if a + b > north:
            continue
        for c in range(min(south, order_a - a) + 1):
            # Once the other three lanes are fixed, filling B as far as
            # possible always wins on the first objective.
            d = min(south - c, order_b - b)
            yield Plan(order_a + order_b - a - b - c - d,
                       a + 2*b + 3*c + 9*d, a, b, c, d)


def best(**scenario):
    return min(plans(**scenario), key=lambda p: (p.unfilled, p.freight))


if __name__ == "__main__":
    assert best() == Plan(0, 40, 0, 8, 8, 0)
    assert best(north=5).unfilled == 3
    assert best(north=0, south=0).unfilled == 16
    assert best(order_a=0, order_b=0).freight == 0
    print("Cheapest lane first costs $80 for 16 pallets.")
    print("Lowest cost at maximum fulfillment", best())
    print("With three fewer pallets in the north", best(north=5))
