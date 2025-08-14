package net.javaguides.ems.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

//import lombok.AllArgsConstructor;
import net.javaguides.ems.dto.EmployeeDto;
import net.javaguides.ems.service.EmployeeService;
@CrossOrigin("*")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
   private EmployeeService employeeService;
   @Autowired
   public EmployeeController(EmployeeService employeeService) {
		this.employeeService = employeeService;
	}
   @PostMapping
   public ResponseEntity<EmployeeDto> createEmployee(@RequestBody EmployeeDto employeeDto) {
       EmployeeDto savedEmployee = employeeService.createEmployee(employeeDto);
       return ResponseEntity.ok(savedEmployee);
   }

   @GetMapping("{id}")
   public ResponseEntity<EmployeeDto> getEmployeeById(@PathVariable("id") Long employeeId){
	                  EmployeeDto employeeDetails = employeeService.getEmployeeById(employeeId);
	                  return ResponseEntity.ok(employeeDetails);
   }
   @GetMapping
   public ResponseEntity<List<EmployeeDto>> getAllEmployees(){
	   List<EmployeeDto> employeeDto = employeeService.getAllEmployees();
	return ResponseEntity.ok(employeeDto);
   }
    @PutMapping("{id}")
   public ResponseEntity<EmployeeDto> updateEmployee(@PathVariable("id") Long employeeId,@RequestBody EmployeeDto updatedEmployee){
	  EmployeeDto up =  employeeService.updateEmployee(employeeId, updatedEmployee);
	return ResponseEntity.ok(up);
	   
   }
   
   @DeleteMapping("{id}")
   public ResponseEntity<String> deleteEmployee(@PathVariable("id") Long employeeId){
	   employeeService.deleteEmployee(employeeId);
	return ResponseEntity.ok("Employee with Id No:"+employeeId+" deleted Successfully");
   }
}
