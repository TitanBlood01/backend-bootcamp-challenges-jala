import * as grpc from "@grpc/grpc-js";
import { GreeterService, GreeterServer } from "./proto/helloworld";
import { HelloRequest, HelloReply } from "./proto/helloworld";

const greeterServer: GreeterServer = {
  sayHello: (call, callback) => {
    const name = call.request.name;
    const reply: HelloReply = { message: `Hello, ${name}` };
    callback(null, reply);
  },
};

function main() {
  const server = new grpc.Server();
  server.addService(GreeterService, greeterServer);
  server.bindAsync("0.0.0.0:50051", grpc.ServerCredentials.createInsecure(), () => {
    console.log("Server running at http://0.0.0.0:50051");
    server.start();
  });
}

main();
