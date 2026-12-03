# Merry Christmas 3D Tree 

A 3D virtual reality scene built with **A-Frame** and **p5.js** (using the `World` wrapper class). It renders a festive Christmas tree decorated with randomized ornaments, a `"star"` label at the top, a `"Merry Christmas!!"` sign in the scene, and a large ground plane against a sky-blue background.

## Overview

Inside `setup()`, `noCanvas()` is called so p5.js only drives scene construction rather than a 2D canvas, and `new World('VRScene')` attaches primitives to the `#VRScene` element in the HTML page:

- **Sky & Ground:** Sets a light-blue background (`rgb(144, 213, 255)`) and adds a `100x100` ground `Plane` rotated `-90°` on the X-axis with subtle metalness (`0.25`).
- **Christmas Tree:** Combines a green `Cone` (`height: 2.4`, `radiusBottom: 1`, randomized green channel between `70` and `200`) for the foliage and a brown `Cylinder` (`height: 1.5`, `radius: 0.25`) for the trunk.
- **Ornaments:** Places `10` small `Sphere` ornaments (`radius: 0.1`) at varying positions and heights around the tree, with randomized red and blue color values (`green: random(0)` evaluates to `0`).
- **3D Text:** Adds a double-sided red `"Merry Christmas!!"` `Text` element (`x: 0, y: 2, z: 2`) and a double-sided `"star"` `Text` element positioned above the tree (`x: 0, y: 2.3, z: 0`).
