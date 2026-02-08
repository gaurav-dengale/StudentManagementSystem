package com.example.demo.service;

import java.util.List;

import com.example.demo.entity.Student;

public interface Stdservice {

	public void addData(Student student);

	public List<Student> getdata();

	public void updateData(int id, Student student);

	public void deleteData(int id);

	

}
