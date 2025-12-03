import mongoose from "mongoose";
import 'dotenv/config'

export async function conectarDB() {
    try{
        const conexion = await mongoose.connect(process.env.SECRET_MONGO)
        console.log("Conexión establecida con mongo Atlas")
    }
    catch(err){
        console.log("Error "+err)
    }
}

export async function mostrarContactos() {
    try{

    }
    catch(err){
        console.log("Error "+err)
    }
}

export default conectarDB


//import mongoose from "mongoose"

//async function conectarBD(){
//	try{
//		const conexion = await mongoose.connect("mongodb+srv://JUANMA:Jm1234@backend.ajqu12o.mongodb.net/?retryWrites=true&w=majority&appName=backend1")
//	    //const conexion = await mongoose.connect("mongodb://localhost:27017/backend1")
//	    console.log("conexion establecida con mongo Atlas")
//	}
//	catch (err){
//		console.log("Error "+ err)
//	}
//}

//export default conectarBD
