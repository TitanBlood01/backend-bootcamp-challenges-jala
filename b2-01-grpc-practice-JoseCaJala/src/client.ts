import * as grpc from "@grpc/grpc-js";
import { GreeterClient } from "./proto/helloworld";
import { HelloRequest } from "./proto/helloworld";

function main() {
  const client = new GreeterClient("localhost:50051", grpc.credentials.createInsecure());

  const request: HelloRequest = { name: "Carla" };

  client.sayHello(request, (err, response) => {
    if (err) {
      console.error("Error:", err);
    } else {
      console.log("Server response:", response?.message);
    }
  });
}

main();