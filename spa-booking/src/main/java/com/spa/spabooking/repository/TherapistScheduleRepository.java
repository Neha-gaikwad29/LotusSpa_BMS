
package com.spa.spabooking.repository;

import com.spa.spabooking.entity.TherapistSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TherapistScheduleRepository
        extends JpaRepository<TherapistSchedule, Long> {

}
