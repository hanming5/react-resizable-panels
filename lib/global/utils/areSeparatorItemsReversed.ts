import { assert } from "../../shared/utils/assert";
import type { MountedAxisState } from "../mutable-state/axes";
import type { RegisteredResizeAxis, RegisteredSeparator } from "../types";

/**
 * Whether the items on either side of a separator have swapped places (along the axis) since the axis was mounted.
 *
 * Items are ordered by their position when the axis mounts, and that order may be stale by now,
 * e.g. if the axis was mounted in a hidden DOM subtree (where every item has the same position)
 * or if the direction of an ancestor element changed afterward (e.g. to dir="rtl").
 */
export function areSeparatorItemsReversed({
  axis,
  axisState,
  separator
}: {
  axis: RegisteredResizeAxis;
  axisState: MountedAxisState;
  separator: RegisteredSeparator;
}): boolean {
  // Axes with a custom layout strategy (e.g. a Grid) don't position items by their own elements
  if (axis.layoutStrategy) {
    return false;
  }

  const items = axisState.separatorToItems.get(separator);
  assert(items, "Matching panels not found");

  const [firstRect, secondRect] = items.map(({ element }) =>
    element.getBoundingClientRect()
  );

  return axis.orientation === "horizontal"
    ? firstRect.left > secondRect.left
    : firstRect.top > secondRect.top;
}
