package mth.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import mth.models.Registration;
import mth.services.RegistrationService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/registrations")
public class RegistrationController {
	@Autowired
	private RegistrationService registrationService;

	@PostMapping
	public Map<String, Object> createRegistration(@RequestBody Registration registration) {
		return registrationService.createRegistration(registration);
	}

	@GetMapping
	public List<Registration> getRegistrations() {
		return registrationService.getRegistrations();
	}

	@DeleteMapping("/{id}")
	public Map<String, Object> deleteRegistration(@PathVariable Long id) {
		return registrationService.deleteRegistration(id);
	}

	@GetMapping("/test")
	public String test() {
		return "Registration API is running";
	}
}
