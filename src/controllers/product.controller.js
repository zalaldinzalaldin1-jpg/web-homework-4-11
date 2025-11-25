import Product from '../schemas/product.schema.js'
import { ApiError } from '../utils/custom-error.js'
import { successRes } from '../utils/sucess-response.js'
import { errorRes } from '../utils/error-response.js'

class ProductController{
    async create(req, res){
        try {
            const product = await Product.create(req.body);
            return successRes(res, product, 201)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async findAll(req, res){
        try {
            const product = await Product.find().populate('category');
            return successRes(res, product)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async findOne(req, res){
        try {
            const product = await Product.findById(req.params?.id).populate('category');
            if (!product) {
                throw new ApiError('product not found', 404)
            };
            return successRes(res, product)
        } catch (error) {
            return errorRes(res. error)
        }
    }
    async update(req, res){
        try {
            const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('category');
            if (!product) {
                throw new ApiError('product not found')
            };
            return successRes(res, product)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async remove(req, res){
        try {
            const product = await Product.findByIdAndDelete(req.params.id).populate('category');
            if (!product) {
                throw new ApiError('product not found')
            };
            return successRes(res, product)
        } catch (error) {
            return errorRes(res, error)
        }
    }
}
export default new ProductController();