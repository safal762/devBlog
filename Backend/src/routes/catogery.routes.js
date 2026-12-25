import Router from "express"
import { verifyJwt } from "../middlewares/auth.middleware.js"
import { addCatogery, deleteCatogery, getAllCatogery } from "../controller/categories.controller.js"

const categoryRouter=Router()

categoryRouter.route("/create-catogery").post(verifyJwt,addCatogery)
categoryRouter.route("/delete-catogery/:catId").delete(verifyJwt,deleteCatogery)
categoryRouter.route("/get-all-catogries").get(verifyJwt,getAllCatogery)
export {categoryRouter}