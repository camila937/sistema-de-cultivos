import axios from "axios";

const conexion = axios.create({ 
  baseURL: "http://127.0.0" 
});

export default conexion;
