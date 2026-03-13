package com.student.management;

import com.student.management.entity.Student;
import com.student.management.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class StudentManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentManagementApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("  SKILL-12: Full-Stack Student Manager");
        System.out.println("  Backend: http://localhost:8080");
        System.out.println("  Frontend: http://localhost:3000");
        System.out.println("========================================");
        System.out.println("  POST   /students");
        System.out.println("  GET    /students");
        System.out.println("  PUT    /students/{id}");
        System.out.println("  DELETE /students/{id}");
        System.out.println("========================================\n");
    }

    @Bean
    CommandLineRunner loadData(StudentRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Student("Ravi Kumar",   "ravi@college.edu",   "B.Tech CSE"));
                repo.save(new Student("Priya Sharma", "priya@college.edu",  "B.Tech IT"));
                repo.save(new Student("Anil Reddy",   "anil@college.edu",   "B.Tech AI&DS"));
                repo.save(new Student("Sneha Patel",  "sneha@college.edu",  "BCA"));
                repo.save(new Student("Vikram Singh", "vikram@college.edu", "MCA"));
                System.out.println("[INFO] 5 sample students loaded.");
            }
        };
    }
}
