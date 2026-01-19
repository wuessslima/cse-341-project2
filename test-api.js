const http = require("http");

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/api/users",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
};

const data = JSON.stringify({
  name: "João Silva",
  email: "joao@example.com",
  phone: "(555) 123-4567",
  department: "Engenharia",
  role: "manager",
  joinDate: "2024-01-15",
  isActive: true,
});

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);

  let responseData = "";
  res.on("data", (chunk) => {
    responseData += chunk;
  });

  res.on("end", () => {
    console.log("Response:", responseData);
  });
});

req.on("error", (error) => {
  console.error("Error:", error.message);
});

req.write(data);
req.end();
