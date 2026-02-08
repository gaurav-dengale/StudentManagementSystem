package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.Student;
import com.example.demo.service.Stdservice;


@RestController
public class Stdcontroller {
   
	@Autowired
	Stdservice stdservice;
	
	@PostMapping("/add")
	public String addData(@RequestBody Student student) {
		
		stdservice.addData(student);
		return" Data add successfully";
	}
	
	@GetMapping("/get")
	public List<Student> getData(){
		return  stdservice.getdata();
	}
	
	@PutMapping("/update/{id}")
	public String updateData(@PathVariable("id") int id,@RequestBody Student student) {
	    
		stdservice.updateData(id,student);
		
		return "Data updated successfully";
	}
	
	@DeleteMapping("/delete/{id}")
	public String deleteData(@PathVariable("id") int id) {
		
		stdservice.deleteData(id);
		
		return "Data deleted successfully";
	}
	
}
