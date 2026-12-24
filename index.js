const http = require("http");
<<<<<<< HEAD
const fs = require("fs");
const { URL } = require("url");

function myHandler(req, res) {
  const myUrl = new URL(req.url, "http://localhost");

  if (myUrl.pathname === "/favicon.ico") {
    return res.end();
  }

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0].trim() ||
    req.socket.remoteAddress;

  const log = `${new Date().toISOString()} : IP: ${ip} | ${req.method} ${req.url} New req Received\n`;

  fs.appendFile("log.txt", log, (err) => {
    if (err) {
      console.log("Error in writing log file", err);
      res.statusCode = 500;
      return res.end("Internal Server Error");
    }

    console.log("Log file written successfully");

    switch (myUrl.pathname) {
      case "/":
        if (req.method === "GET") {
          fs.readFile("data.txt", "utf8", (err, data) => {
            if (err) {
              console.log("Error reading file", err);
              res.statusCode = 500;
              return res.end("Error reading file");
            }

            res.writeHead(200, {
              "Content-Type": "text/plain",
            });
            res.end(data);
          });
        } else {
          res.statusCode = 405;
          res.end("Method Not Allowed");
        }
        break;

      case "/about":
        res.writeHead(200, {
          "Content-Type": "text/plain",
        });

        const username = myUrl.searchParams.get("name");
        if (username) {
          res.write(`Hello, ${username}!\n`);
        } else {
          res.write("Hello!\n");
        }
        res.end("Im Ahmad Hassan Masud");
        break;

      case "/username":
        res.end("Username Page");
        break;

      case "/search":
        const query = myUrl.searchParams.get("search_query");
        res.end("Here are your results for " + query);
        break;

      case "/signup":
        if (req.method === "GET") {
          res.end("This is a signup form");
        } else if (req.method === "POST") {
          res.end("This is a signup form submission");
        } else {
          res.statusCode = 405;
          res.end("Method Not Allowed");
        }
        break;

      default:
        res.statusCode = 404;
        res.end("404 Page Not Found");
    }
  });
}

const myServer = http.createServer(myHandler);

myServer.listen(8000, () => {
  console.log("Server is running on port 8000");
});

// const http = require("http");
// With the help of express, we can easily handle routing and middleware in our application. Here's a simple example of how to set up an Express server with basic routes:

// const express = require("express");

// const app = express();

// app.get("/", (req, res) => {
//   return res.send("?home page");
// });

// app.get("/about", (req, res) => {
//   return res.send("about page");
// });

// app.listen(8000, () => {
=======

// I have made server with fs and url and is commented out because we are using express because it eliminates repetitive boilerplate code and provides a clean, scalable structure for realworld web applications...
// const fs = require("fs");
// const { URL } = require("url");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  return res.send("?home page");
});

app.get("/about", (req, res) => {
  return res.send("about page");
});

app.listen(8000, () => {
  console.log("Server is running on port 8000");
});

// function myHandler(req, res) {
//   if (req.url === "/favicon.ico") {
//     return res.end();
//   }

//   const ip =
//     req.headers["x-forwarded-for"]?.split(",")[0].trim() ||
//     req.socket.remoteAddress;

//   const log = `${new Date().toISOString()} : IP: ${ip} | ${req.method} ${req.url} New req Received\n`;

//   const myUrl = new URL(req.url, `http://${req.headers.host}`);

//   fs.appendFile("log.txt", log, (err) => {
//     if (err) {
//       console.log("Error in writing log file", err);
//       res.statusCode = 500;
//       return res.end("Internal Server Error");
//     }

//     console.log("Log file written successfully");

//     switch (myUrl.pathname) {
//       case "/":
//         if (req.method === "GET") res.end("home page");
//         break;

//       case "/about":
//         const username = myUrl.searchParams.get("name");
//         if (username) {
//           res.write(`Hello, ${username}!\n`);
//         } else {
//           res.write("Hello!\n");
//         }
//         res.end("Im Ahmad Hassan Masud");
//         break;

//       case "/username":
//         res.end("Username Page");
//         break;

//       case "/search":
//         const query = myUrl.searchParams.get("search_query");
//         res.end("Here are your results for " + query);
//         break;

//       case "/signup":
//         if (req.method === "GET") res.end("This is a signup form");
//         else if (req.method === "POST")
//           res.end("This is a signup form submission");
//         break;

//       default:
//         res.statusCode = 404;
//         res.end("404 Page Not Found");
//     }
//   });
// }

// const myServer = http.createServer(app);

// myServer.listen(8000, () => {
>>>>>>> 58825d59a1e490bcaa5d58722b8914611714fff6
//   console.log("Server is running on port 8000");
// });
