package mth.services;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.models.Registration;
import mth.repository.RegistrationRepository;

@Service
public class RegistrationService {
	@Autowired
	private RegistrationRepository registrationRepository;

	public Map<String, Object> createRegistration(Registration registration) {
		Map<String, Object> response = new HashMap<>();

		try {
			List<String> errors = validate(registration);
			if (!errors.isEmpty()) {
				response.put("success", false);
				response.put("code", 400);
				response.put("message", String.join(", ", errors));
				return response;
			}

			Registration saved = registrationRepository.save(registration);
			response.put("success", true);
			response.put("code", 200);
			response.put("message", "Registration successful!");
			response.put("id", saved.getId());
		} catch (Exception e) {
			response.put("success", false);
			response.put("code", 500);
			response.put("message", e.getMessage());
		}

		return response;
	}

	public List<Registration> getRegistrations() {
		return registrationRepository.findAll();
	}

	public Map<String, Object> deleteRegistration(Long id) {
		Map<String, Object> response = new HashMap<>();

		if (!registrationRepository.existsById(id)) {
			response.put("success", false);
			response.put("code", 404);
			response.put("message", "Registration not found");
			return response;
		}

		registrationRepository.deleteById(id);
		response.put("success", true);
		response.put("code", 200);
		response.put("message", "Registration deleted");
		return response;
	}

	private List<String> validate(Registration registration) {
		return java.util.stream.Stream.of(
				isBlank(registration.getFirstName()) ? "First name required" : null,
				isBlank(registration.getLastName()) ? "Last name required" : null,
				isBlank(registration.getEmail()) || !registration.getEmail().contains("@") ? "Valid email required" : null,
				registration.getDateOfBirth() == null ? "Date of birth required" : null,
				isBlank(registration.getPhone()) ? "Phone required" : null,
				isBlank(registration.getAddress()) ? "Address required" : null,
				isBlank(registration.getCity()) ? "City required" : null,
				isBlank(registration.getState()) ? "State required" : null,
				isBlank(registration.getZipCode()) ? "Zip code required" : null,
				isBlank(registration.getPreferences()) ? "Select at least one preference" : null)
			.filter(error -> error != null)
			.toList();
	}

	private boolean isBlank(String value) {
		return value == null || value.trim().isEmpty();
	}
}
