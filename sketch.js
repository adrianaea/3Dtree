// variable to hold a reference to our A-Frame world
let world;

function setup() {
	// no canvas needed
	noCanvas();

	// construct the A-Frame world
	// this function requires a reference to the ID of the 'a-scene' tag in our HTML document
	world = new World('VRScene');

	// set a background color for the world using RGB values
	world.setBackground(144, 213, 255);

	// now that we have a world we can add elements to it using a series of wrapper classes

	// cone primitive
	var co = new Cone({
						x: 0 , y:1, z:0,
						height:2.4,
						radiusBottom: 1, radiusTop: 0,
						red: 0, green:random(70,200), blue: 0,
					});
	world.add(co);

	// cylinder primitive
	var cl = new Cylinder({
						x: 0 , y:-1, z:0,
						height:1.5,
						radius: 0.25,
						red: 150, green: 75, blue: 0,
					});
	world.add(cl);


  //ornaments
  // sphere primitive
	var s = new Sphere({
						x:1, y:0, z:0,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);
  // sphere primitive
	var s = new Sphere({
						x:0, y:0, z:1,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);
  // sphere primitive
	var s = new Sphere({
						x:-1, y:0, z:0,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);
  // sphere primitive
	var s = new Sphere({
						x:0, y:0, z:-1,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);


  // sphere primitive
	var s = new Sphere({
						x:-0.6, y:0.5, z:0.5,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);
  // sphere primitive
	var s = new Sphere({
						x:0.6, y:0.5, z:-0.5,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);
  // sphere primitive
	var s = new Sphere({
						x:-0.4, y:1, z:-0.4,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);

  // sphere primitive
	var s = new Sphere({
						x:0.4, y:1, z:0.4,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);

    // sphere primitive
	var s = new Sphere({
						x:0.2, y:1.5, z:-0.3,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);
  // sphere primitive
	var s = new Sphere({
						x:-0.2, y:1.5, z:0.3,
						radius: .1,
						red:random(255), green:random(0), blue:random(255)
					});
	world.add(s);

  

	// text primitive
	// you can select a font from one on this list:  https://aframe.io/docs/1.2.0/components/text.html#stock-fonts
	// note that you can increase the text size using the 'scale' property, which is discussed in a later example
	var text = new Text({
		text: 'Merry Christmas!!',
		red: 255, green: 10, blue: 10,
		side: 'double',
		x: 0, y: 2, z: 2,
		scaleX: 15, scaleY: 15, scaleZ: 5
	});
	world.add(text);

	var text = new Text({
		text: 'star',
		red: 200, green: 200, blue: 120,
		side: 'double',
		x: 0, y: 2.3, z: 0,
		scaleX: 10, scaleY: 10, scaleZ: 15
	});
	world.add(text);


	// create a plane to serve as our "ground"
	var g = new Plane({x:0, y:-1, z:0, width:100, height:100, red:0, green:102, blue:153, rotationX:-90, metalness:0.25});

	// add the plane to our world
	world.add(g);
}

function draw() {

}
