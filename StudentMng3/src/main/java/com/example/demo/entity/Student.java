package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Student {
     
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int stdid;
	private String stdname;
	private String stdbranch;
	
	public Student() {
		// TODO Auto-generated constructor stub
	}

	public Student(int stdid, String stdname, String stdbranch) {
		super();
		this.stdid = stdid;
		this.stdname = stdname;
		this.stdbranch = stdbranch;
	}

	public int getStdid() {
		return stdid;
	}

	public void setStdid(int stdid) {
		this.stdid = stdid;
	}

	public String getStdname() {
		return stdname;
	}

	public void setStdname(String stdname) {
		this.stdname = stdname;
	}

	public String getStdbranch() {
		return stdbranch;
	}

	public void setStdbranch(String stdbranch) {
		this.stdbranch = stdbranch;
	}

	@Override
	public String toString() {
		return "Student [stdid=" + stdid + ", stdname=" + stdname + ", stdbranch=" + stdbranch + "]";
	}
	
	
} 
