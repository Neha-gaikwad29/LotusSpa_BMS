
package com.spa.spabooking.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "treatment_packages")
public class TreatmentPackage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String packageName;

    private String description;

    private String treatmentName;

    private int numberOfSessions;

    private double price;

    private int validityDays;

    private boolean active = true;

    public TreatmentPackage() {
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPackageName() { return packageName; }
    public void setPackageName(String packageName) {
        this.packageName = packageName;
    }

    public String getDescription() { return description; }
    public void setDescription(String description) {
        this.description = description;
    }

    public String getTreatmentName() { return treatmentName; }
    public void setTreatmentName(String treatmentName) {
        this.treatmentName = treatmentName;
    }

    public int getNumberOfSessions() { return numberOfSessions; }
    public void setNumberOfSessions(int numberOfSessions) {
        this.numberOfSessions = numberOfSessions;
    }

    public double getPrice() { return price; }
    public void setPrice(double price) {
        this.price = price;
    }

    public int getValidityDays() { return validityDays; }
    public void setValidityDays(int validityDays) {
        this.validityDays = validityDays;
    }

    public boolean isActive() { return active; }
    public void setActive(boolean active) {
        this.active = active;
    }
}
