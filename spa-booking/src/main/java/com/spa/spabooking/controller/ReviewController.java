
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.Review;
import com.spa.spabooking.repository.ReviewRepository;

import jakarta.annotation.PostConstruct;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewRepository reviewRepository;

    public ReviewController(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    @PostConstruct
    public void showApiAddresses() {
        System.out.println("\n===== REVIEW API ADDRESSES =====");
        System.out.println("GET    : http://localhost:8080/api/reviews");
        System.out.println("POST   : http://localhost:8080/api/reviews");
        System.out.println("PUT    : http://localhost:8080/api/reviews/{id}");
        System.out.println("DELETE : http://localhost:8080/api/reviews/{id}");
        System.out.println("================================\n");
    }

    @GetMapping
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    @PostMapping
    public Review addReview(@RequestBody Review review) {
        if (review.getRating() < 1 || review.getRating() > 5) {
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        }

        return reviewRepository.save(review);
    }

    @PutMapping("/{id}")
    public Review updateReview(
            @PathVariable Long id,
            @RequestBody Review updatedReview) {

        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        if (updatedReview.getRating() < 1 || updatedReview.getRating() > 5) {
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        }

        review.setAppointmentId(updatedReview.getAppointmentId());
        review.setCustomerName(updatedReview.getCustomerName());
        review.setTreatmentName(updatedReview.getTreatmentName());
        review.setRating(updatedReview.getRating());
        review.setComment(updatedReview.getComment());
        review.setReviewDate(updatedReview.getReviewDate());

        return reviewRepository.save(review);
    }

    @DeleteMapping("/{id}")
    public String deleteReview(@PathVariable Long id) {
        reviewRepository.deleteById(id);
        return "Review deleted successfully!";
    }
}
