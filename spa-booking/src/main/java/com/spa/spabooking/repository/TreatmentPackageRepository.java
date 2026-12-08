
package com.spa.spabooking.repository;

import com.spa.spabooking.entity.TreatmentPackage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TreatmentPackageRepository
        extends JpaRepository<TreatmentPackage, Long> {

}
