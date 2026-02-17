import axios from "axios";
import { ApiPort } from "../../core/ports/ApiPort";

const http = axios.create({
  baseURL:"http://localhost:3000"
});

export const api:ApiPort = {

  async getRoutes(){
    return (await http.get("/routes")).data;
  },

  async setBaseline(id){
    await http.post(`/routes/${id}/baseline`);
  },

  async getComparison(){
    return (await http.get("/routes/comparison")).data;
  },

  async getCB(shipId,year){
    return (await http.get(`/compliance/cb?shipId=${shipId}&year=${year}`)).data;
  },

  async bank(shipId,year,amount){
    await http.post("/banking/bank",{shipId,year,amount});
  },

  async apply(shipId,year,amount){
    await http.post("/banking/apply",{shipId,year,amount});
  },

  async createPool(year,members){
    return (await http.post("/pools",{year,members})).data;
  }
}
