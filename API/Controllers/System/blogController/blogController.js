const BadRequestError = require('../../../Error_Handlers/badRequestError');
const Blog = require('../../../Models/SystemModels/blogModel/blogmodel');

const { StatusCodes } = require("http-status-codes");
//const mongoose = require('mongoose');
//const multer = require('multer');


const create_Blog = async (req, res) => {
    const { description, category, title } = req.body;
    const picture = req.files[0];
    if (!description) throw new BadRequestError();
    if (!category) throw new BadRequestError();
    if (!title) throw new BadRequestError();
    req.body.image = picture.path;

    try {
        const blog = await Blog.create({ ...req.body });
        res.status(200).json({ message: "successfully created...", blog: blog });
        //res.redirect('/index_blog');
        //res.render('index',{title:'Blogs',blog: blog})
    } catch (error) {
        return res.status(500).json({ error: error });
    }

};

const update_Blog = async (req, res) => {
    const id = req.params.id;
    const status = req.body.status === 'published' ? 'published' : 'draft';
    const image = req.body.image;
    const title = req.body.title;
    const category = req.body.category;
    const tags = req.body.tags;
    const description = req.body.description;

    Blog.findByIdAndUpdate(
        id,
        {
            $set: {
                image: image, title: title, category: category, tags: tags,
                description: description, status: status
            }
        }, { new: true },
        (error, updatedBlog) => {
            if (error) {
                return res.status(500).json({ error: 'occured error updating Blog' });
            }
            //res.redirect('/index_blog');
            res.json({ message: 'Blog has been updated', blog: updatedBlog });
        }
    );

}

const index_Blog = async (req, res) => {
    const {searchPattern, searchField } = req.query;
    const queryObject={};

    if (searchPattern && searchField) {
        const regexPattern = new RegExp(searchPattern, 'i'); // 'i' for case-insensitive search
        queryObject[searchField] = {
            $regex: regexPattern,
        };
    }

    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const skipBy = (page - 1) * limit;

    const initialQuery = Blog.find(queryObject);
    if (limit) initialQuery.skip(skipBy).limit(limit);
    const blogs = await initialQuery;

    res.status(StatusCodes.OK).json({ blog: blogs });
}

const count_Blogs=async(req,res)=>{
    const blogNumber = await UserModel.countDocuments({});
    res.status(StatusCodes.OK).json({ number: blogNumber });
}
const delete_Blog = async (req, res) => {
    const id = req.params.id;
    Blog.findByIdAndRemove({ _id: id }, (error, blog) => {
        if (error) {
            return res.status(500).json({ error: 'occured error deleting blog' });
        }
        //res.redirect('/index_blog');
        res.json({ message: 'blog has been deleted successfully', blog: blog });
    });
}

const search_Blog = async (req, res) => {
    const id = req.params.id;
    const blog = await Blog.findById({ _id: id });
    if (!blog) {
        return res.status(500).json({ error: 'Error deleting Blog' });
    }
    res.json({ blog: blog });
    //res.render('detail',{title:'blog detail',blogs: blog});
}
module.exports = { create_Blog, update_Blog, index_Blog, delete_Blog, search_Blog, count_Blogs}