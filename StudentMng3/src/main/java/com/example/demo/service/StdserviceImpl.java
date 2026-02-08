package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.dao.Stdrepository;
import com.example.demo.entity.Student;

@Service
public class StdserviceImpl implements Stdservice{

	@Autowired
	Stdrepository stdrepository;
	
	@Override
	public void addData(Student student) {
		
		stdrepository.save(student);
	}

	@Override
	public List<Student> getdata() {
		
		return stdrepository.findAll();
	}

	@Override
	public void updateData(int id, Student student) {
		
		Student existingdata=stdrepository.findById(id).orElse(null);
		
		if(existingdata!=null) {
			
			existingdata.setStdname(student.getStdname());
			existingdata.setStdbranch(student.getStdbranch());
			stdrepository.save(existingdata);
		}
	}

	@Override
	public void deleteData(int id) {
		
		stdrepository.deleteById(id);
		
	}

	
		
		
		
	

}
