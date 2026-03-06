const http = require("http");
const fs = require("fs");
const { error } = require("console");

const userRequestHandler = (req, res) => {
  if (req.method == "POST" && req.url.toLowerCase() === "/selected-item-list") {
    //console.log("post contains: ", res);
    const body = [];

    req.on("data", (chunk) => {
      body.push(chunk);
    });

    req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      //console.log("Payload:", parsedBody);

      const params = new URLSearchParams(parsedBody);
      const bodyObject = Object.fromEntries(params);
      //const size = params.get("Size");
      //const customer = params.get("Person");

      //console.log("Selected Size:", size);
      fs.appendFileSync(
        "Final_items_list.txt",
        JSON.stringify(`${bodyObject.Person} : ${bodyObject.Size}\n`),
      );
      res.statusCode = 302;
      //console.log("post contains: ", res);
      //console.log("request contains:", req);
      res.setHeader("Location", "/");
      res.end();
    });
    return;
  }
  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>Myntra</title></head>");
  res.write(`
    <nav>
      <ul>
        <li>
          <a href="/Home">Home</a>
        </li>
        <li>
          <a href="/Men">Men</a>
        </li>
        <li>
          <a href="/Women">Women</a>
        </li>
        <li>
          <a href="/Kids">Kids</a>
        </li>
        <li>
          <a href="/Cart">Cart</a>
        </li>
      </ul>
    </nav>
  `);
  //es.end();

  if (req.url === "/") {
    res.write("<body><h1>Welcome to Myntra </h1></body>");
    return res.end();
  } else if (req.url === "/Home") {
    res.write("<body><h1>Welcome to Home Page </h1></body>");
    return res.end();
  } else if (req.url === "/Men") {
    res.write("<body><h1>Welcome to Men Section </h1></body>");
    res.write('<form action ="/selected-item-list" method="POST">');
    res.write(
      '<input type="text" id="name" name ="Person" placeholder="Enter your details"> <br><br>',
    );
    res.write('<label for="Size"> Select Size: </label>');
    res.write('<input type="radio" id="S" name="Size" value="Small">');
    res.write('<label for="S">Small</label>');
    res.write('<input type="radio" id="M" name="Size" value="Medium">');
    res.write('<label for="S">Medium</label>');
    res.write('<input type="radio" id="L" name="Size" value="Large">');
    res.write('<label for="S">Large</label><br>');
    res.write('<br><button type="submit"> Submit </button>');
    return res.end();
  } else if (req.url === "/Women") {
    res.write("<body><h1>Welcome to Women Section </h1></body>");
    res.write('<form action ="/selected-item-list" method="POST">');
    res.write(
      '<input type="text" id="name" name ="Person" placeholder="Enter your details"> <br><br>',
    );
    res.write('<label for="Size"> Select Size: </label>');
    res.write('<input type="radio" id="S" name="Size" value="Small"');
    res.write('<label for="S">Small</label>');
    res.write('<input type="radio" id="M" name="Size" value="Medium"');
    res.write('<label for="S">Medium</label>');
    res.write('<input type="radio" id="L" name="Size" value="Large"');
    res.write('<label for="S">Large</label><br>');
    res.write('<br><button type="submit"> Submit </button>');
    return res.end();
  } else if (req.url === "/Kids") {
    res.write("<body><h1>Welcome to Kids Section </h1></body>");
    res.write('<form action ="/selected-item-list" method="POST">');
    res.write(
      '<input type="text" id="name" name ="Person" placeholder="Enter your details"> <br><br>',
    );
    res.write('<label for="Size"> Select Size: </label>');
    res.write('<input type="radio" id="S" name="Size" value="Small"');
    res.write('<label for="S">Small</label>');
    res.write('<input type="radio" id="M" name="Size" value="Medium"');
    res.write('<label for="S">Medium</label>');
    res.write('<input type="radio" id="L" name="Size" value="Large"');
    res.write('<label for="S">Large</label><br>');
    res.write('<br><button type="submit"> Submit </button>');
    return res.end();
  } else if (req.url === "/Cart") {
    res.write("<body><h1>Check your cart and Proceed to Payment</h1>");

    try {
      const data = fs.readFileSync("Final_items_list.txt", "utf8");
      res.write(`<pre>${data}<br><br></pre>`);
    } catch (error) {
      console.error("Error Reading is:", error);
      res.write("<h2>No items in cart</h2>");
    }

    res.write("</body>");
    return res.end();
  }
  res.write("<body><h1>Welcome to a bug </h1></body>");
  res.write("<html>");
  return res.end();
  //process.exit(); // to exit event loop
};

module.exports = userRequestHandler;
