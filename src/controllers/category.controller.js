import Category from '../schemas/category.schema.js'
import { ApiError } from '../utils/custom-error.js'
import { successRes } from '../utils/sucess-response.js'
import { errorRes } from '../utils/error-response.js'

class CategoryController{
    async create(req, res){
        console.log('sotuv ofisi');
        try {
            const category = await Category.findOne({ name: req.body.name});
            if(category){
                throw new ApiError('this category already exists', 409);
            }
            const newCategory = await Category.create(req.body);
            return successRes(res, newCategory, 201)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async findAll(req, res){
        try {
            const categories = await Category.find();
            return successRes(res, categories)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async findOne(req, res){
        try {
            const category = await Category.findById(req.params?.id);
            if (!category) {
                throw new ApiError('category not found', 404);
            };
            return successRes(res, category)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async update(req, res){
        try {
            const category = await Category.findById(req.params?.id);
            if (!category) {
                throw new ApiError('category not found', 404);
            };
            const updateCategory = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
            return successRes(res, updateCategory)
        } catch (error) {
            return errorRes(res, error)
        }
    }
    async remove(req, res){
        try {
            const category = await Category.findByIdAndDelete(req.params.id);
            if (!category) {
                throw new ApiError('category not found', 404)
            };
            return successRes(res, {})
        } catch (error) {
            return errorRes(res, error)
        }
    }
}
export default new CategoryController();