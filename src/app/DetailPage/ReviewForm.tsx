"use client";
import React, { useState } from "react";
import { reviewService } from "../../services/reviewService";

interface Props {
    productId: string;
    sellerId: string;
    onSuccess?: () => void;
}

const ReviewForm = ({ productId, sellerId, onSuccess }: Props) => {
    const [rating, setRating] = useState(0);
    const [description, setDescription] = useState("");
    const [images, setImages] = useState<File[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleRating = (rate: number) => {
        setRating(rate);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setImages(Array.from(e.target.files));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) {
            setError("Please select a rating");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append("rating", rating.toString());
            formData.append("description", description);
            formData.append("productId", productId);
            formData.append("sellerId", sellerId);
            // CustomerId should ideally come from auth context, for now placeholder
            formData.append("customerId", "65bdb06f85e4a5001bd6a47a");

            images.forEach((img) => {
                formData.append("images", img);
            });

            await reviewService.submitReview(formData);

            // Reset form
            setRating(0);
            setDescription("");
            setImages([]);

            if (onSuccess) onSuccess();

            // Close modal using bootstrap API if needed
            const modal = document.querySelector("#reviewFormModal") as any;
            if (modal && typeof window !== "undefined" && (window as any).bootstrap) {
                const bsModal = (window as any).bootstrap.Modal.getInstance(modal);
                if (bsModal) bsModal.hide();
            }
        } catch (err: any) {
            setError(err.message || "Failed to submit review");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal fade" id="reviewFormModal" tabIndex={-1} aria-labelledby="reviewFormModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-radius-2xl border-0 overflow-hidden">
                    <div className="modal-header bg-dark border-0">
                        <h5 className="modal-title text-white" id="reviewFormModalLabel">Write a Review</h5>
                        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body p-4 text-start">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4 text-center">
                                <label className="form-label d-block text-black fw-bold mb-2">Rate your experience</label>
                                <div className="d-flex justify-content-center gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <i
                                            key={star}
                                            className={`bi bi-star${star <= rating ? "-fill" : ""} fs-2 cursor-pointer ${star <= rating ? "text-success" : "text-gray-300"}`}
                                            onClick={() => handleRating(star)}
                                        ></i>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label text-black fw-bold">Your Review</label>
                                <textarea
                                    className="form-control border-radius-lg p-3"
                                    rows={4}
                                    placeholder="Tell others about your experience..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <div className="mb-3">
                                <label className="form-label text-black fw-bold">Add Photos (Optional)</label>
                                <input
                                    type="file"
                                    className="form-control border-radius-lg"
                                    multiple
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                                <small className="text-muted">You can select up to 5 images</small>
                            </div>

                            {error && <div className="alert alert-danger text-white border-radius-lg mb-3">{error}</div>}

                            <div className="mt-4">
                                <button
                                    type="submit"
                                    className="btn btn-dark w-100 btn-lg shadow-sm border-radius-lg"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    ) : "Submit Review"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewForm;
