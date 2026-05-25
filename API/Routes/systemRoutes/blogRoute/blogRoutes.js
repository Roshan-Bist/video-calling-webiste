const router = require("express").Router();
const blogController = require('../../../Controllers/System/blogController/blogController');
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      return cb(null, 'Blogs/'); // Destination folder for uploaded files
    },
    filename: function (req, file, cb) {
      return cb(null, `${Date.now()}-${file.originalname}`);
    },
  });
  
const upload = multer({ storage:storage });

router.post('/blog/create-blog',upload.array('image',1),blogController.create_Blog);
router.route("/blogs/number").get(blogController.count_Blogs);
router.get('/blog/All-blogs', blogController.index_Blog);
router.patch('/blog/update-blog/:id',blogController.update_Blog);
router.delete('/blog/delete-blog/:id',blogController.delete_Blog);
router.get('/blog/search-blog/:id', blogController.search_Blog);

module.exports = router;