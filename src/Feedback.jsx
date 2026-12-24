
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import "./Feedback.css";

function Feedback() {
    const [feedbacks, setFeedbacks] = useState([]);

    // Yup Validation Schema
    const validationSchema = Yup.object({
        username: Yup.string()
            .min(3, "Username must be at least 3 characters")
            .max(30, "Username cannot exceed 30 characters")
            .required("Username is required"),

        rating: Yup.number()
            .min(1, "Please select a rating")
            .max(5, "Rating cannot exceed 5")
            .required("Rating is required"),

        comment: Yup.string()
            .min(10, "Comment must be at least 10 characters")
            .max(500, "Comment cannot exceed 500 characters")
            .required("Please write your feedback")
    });

    // Formik
    const formik = useFormik({
        initialValues: {
            username: "",
            rating: 0,
            comment: ""
        },

        validationSchema,

        onSubmit: (values, { resetForm }) => {
            const newFeedback = {
                id: Date.now(),
                username: values.username,
                rating: values.rating,
                comment: values.comment
            };

            setFeedbacks((prev) => [newFeedback, ...prev]);

            alert("Thank you for your feedback!");

            resetForm();
        }
    });

    return (
        <div className="feedback-container">

            {/* Feedback Form */}
            <div className="feedback-card">

                <h1>Share Your Feedback</h1>

                <p className="subtitle">
                    We would love to hear your thoughts!
                </p>

                <form onSubmit={formik.handleSubmit}>

                    {/* Username */}
                    <label>Username</label>

                    <input
                        type="text"
                        name="username"
                        placeholder="Enter your name"
                        value={formik.values.username}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    {formik.touched.username &&
                        formik.errors.username && (
                            <p className="error">
                                {formik.errors.username}
                            </p>
                        )}

                    {/* Rating */}
                    <label>Rate Your Experience</label>

                    <div className="stars">

                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                className={
                                    star <= formik.values.rating
                                        ? "star active"
                                        : "star"
                                }
                                onClick={() =>
                                    formik.setFieldValue("rating", star)
                                }
                                onBlur={() =>
                                    formik.setFieldTouched("rating", true)
                                }
                                aria-label={`Rate ${star} out of 5 stars`}
                            >
                                ★
                            </button>
                        ))}

                    </div>

                    <p className="rating-text">
                        {formik.values.rating === 0
                            ? "Select your rating"
                            : `${formik.values.rating} out of 5 stars`}
                    </p>

                    {formik.touched.rating &&
                        formik.errors.rating && (
                            <p className="error">
                                {formik.errors.rating}
                            </p>
                        )}

                    {/* Comments */}
                    <label>Your Comments</label>

                    <textarea
                        name="comment"
                        placeholder="Write your feedback here..."
                        rows="5"
                        value={formik.values.comment}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />

                    {formik.touched.comment &&
                        formik.errors.comment && (
                            <p className="error">
                                {formik.errors.comment}
                            </p>
                        )}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="submit-btn"
                    >
                        Submit Feedback
                    </button>

                </form>
            </div>

            {/* Customer Reviews */}
            <div className="reviews-section">

                <h2>Customer Reviews</h2>

                {feedbacks.length === 0 ? (
                    <p className="empty">
                        No reviews yet. Be the first to review!
                    </p>
                ) : (
                    feedbacks.map((feedback) => (
                        <div
                            className="review-card"
                            key={feedback.id}
                        >
                            <h3>{feedback.username}</h3>

                            <div className="review-stars">
                                {"★".repeat(feedback.rating)}
                                {"☆".repeat(5 - feedback.rating)}
                            </div>

                            <p>{feedback.comment}</p>
                        </div>
                    ))
                )}

            </div>

        </div>
    );
}

export default Feedback;

