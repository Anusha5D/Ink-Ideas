import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useRef, useState } from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import JoditEditor from 'jodit-react';
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { toast } from 'sonner'
import { setBlog } from '@/redux/blogSlice'

const UpdateBlog = () => {

    const editor = useRef(null);

    const [loading, setLoading] = useState(false)
    const params = useParams()
    const id = params.blogId

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { blog } = useSelector(store => store.blog)
    const selectBlog = blog.find(b => b._id === id)

    // Content for Jodit
    const [content, setContent] = useState(selectBlog?.description)

    const [blogData, setBlogData] = useState({
        title: selectBlog?.title,
        subtitle: selectBlog?.subtitle,
        description: selectBlog?.description,
        category: selectBlog?.category,
        thumbnail: selectBlog?.thumbnail
    });

    const [previewThumbnail, setPreviewThumbnail] = useState(selectBlog?.thumbnail);

    // Handle input fields
    const handleChange = (e) => {
        setBlogData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    // Handle category selection
    const selectCategory = (value) => {
        setBlogData(prev => ({ ...prev, category: value }))
    }

    // Handle Image Selection
    const selectThumbnail = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setBlogData(prev => ({ ...prev, thumbnail: file }))
            const reader = new FileReader();
            reader.onloadend = () => setPreviewThumbnail(reader.result);
            reader.readAsDataURL(file);
        }
    };

    // Update Blog Handler
    const updateBlogHandler = async () => {

        const formData = new FormData();
        formData.append("title", blogData.title);
        formData.append("subtitle", blogData.subtitle);
        formData.append("description", content);
        formData.append("category", blogData.category);
        if (blogData.thumbnail && blogData.thumbnail instanceof File) {
    formData.append("file", blogData.thumbnail);
}


        try {
            setLoading(true);

            const res = await axios.put(`http://localhost:3000/api/v1/blog/${id}`, formData, {

                withCredentials: true
            });

            if (res.data.success) {
                toast.success("Blog updated successfully!");
                navigate(`/dashboard/your-blog`);
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    // Toggle Publish status
    const togglePublishUnpublish = async () => {
        try {
            const res = await axios.patch(
                `http://localhost:3000/api/v1/blog/${id}?publish=${!selectBlog.isPublished}`
            );

            if (res.data.success) {
                toast.success(res.data.message);
                navigate(`/dashboard/your-blog`);
            }

        } catch (error) {
            console.log(error);
            toast.error("Failed to update");
        }
    };

    // Delete blog
    const deleteBlog = async () => {
        try {
            const res = await axios.delete(
                `http://localhost:3000/api/v1/blog/delete/${id}`,
                { withCredentials: true }
            );

            if (res.data.success) {
                const updatedBlogs = blog.filter(b => b._id !== id);
                dispatch(setBlog(updatedBlogs));
                toast.success("Blog deleted!");
                navigate("/dashboard/your-blog");
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    };

    return (
        <div className='pb-10 px-3 pt-20 md:ml-[320px]'>
            <div className='max-w-6xl mx-auto mt-8'>
                <Card className="w-full bg-white dark:bg-gray-800 p-5 space-y-2">

                    <h1 className='text-4xl font-bold'>Edit Blog</h1>
                    <p>Make changes to your blog. Don't forget to save!</p>

                    {/* Publish / Delete Buttons */}
                    <div className="space-x-2">
                        <Button onClick={togglePublishUnpublish}>
                            {selectBlog?.isPublished ? "Unpublish" : "Publish"}
                        </Button>
                        <Button variant="destructive" onClick={deleteBlog}>
                            Delete Blog
                        </Button>
                    </div>

                    {/* Title */}
                    <div className='pt-10'>
                        <Label>Title</Label>
                        <Input
                            type="text"
                            name="title"
                            value={blogData.title}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Subtitle */}
                    <div>
                        <Label>Subtitle</Label>
                        <Input
                            type="text"
                            name="subtitle"
                            value={blogData.subtitle}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <Label>Description</Label>
                        <JoditEditor
                            ref={editor}
                            value={content}
                            onChange={(newContent) => setContent(newContent)}
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <Label>Category</Label>
                        <Select onValueChange={selectCategory} defaultValue={blogData.category}>
                            <SelectTrigger className="w-[200px]">
                                <SelectValue placeholder="Choose category" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="Web Development">Web Development</SelectItem>
                                    <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                                    <SelectItem value="Blogging">Blogging</SelectItem>
                                    <SelectItem value="Photography">Photography</SelectItem>
                                    <SelectItem value="Cooking">Cooking</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Thumbnail */}
                    <div>
                        <Label>Thumbnail</Label>
                        <Input type="file" accept="image/*" onChange={selectThumbnail} />

                        {previewThumbnail && (
                            <img src={previewThumbnail} alt="thumbnail" className='w-44 mt-3 rounded-md' />
                        )}
                    </div>

                    {/* Buttons */}
                    <div className='flex gap-3'>
                        <Button variant="outline" onClick={() => navigate(-1)}>Back</Button>

                        <Button onClick={updateBlogHandler}>
                            {loading ? "Saving..." : "Save"}
                        </Button>
                    </div>

                </Card>
            </div>
        </div>
    )
};

export default UpdateBlog;
