const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

//loading proto in our server
const packageDefinition = protoLoader.loadSync("todo.proto", {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
});
const todosProto = grpc.loadPackageDefinition(packageDefinition); //loading package definition into grpc object

// creating grpc client
const client = new todosProto.TodoService('localhost:50051', grpc.credentials.createInsecure());

//calling listTodos rpc
client.listTodos({}, (err, response) => {
    if (!err) {
        console.log('Todo List:', response);
    } else {
        console.error(err);
    }
});

// //calling createTodo rpc
// let newTodo={
//     id:'3',
//     title:'Third Todo',
//     content:'This is the third todo item'
// };
// client.createTodo(newTodo,(err,response)=>{
//     if(!err){
//         console.log('Created Todo:',response);
//     }else{
//         console.error(err);
//     }
// });

// calling getTodo rpc
let todoRequest = { id: '3' };
client.getTodo(todoRequest, (err, response) => {
    if (!err) {
        console.log('Fetched Todo:', response);
    } else {
        console.error(err);
    }
});