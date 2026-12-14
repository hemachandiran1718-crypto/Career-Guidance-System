
package com.career.guidance.repository;

import com.career.guidance.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ResumeRepository extends JpaRepository<Resume, Integer> {

    List<Resume> findByStudentId(Integer studentId);
}
