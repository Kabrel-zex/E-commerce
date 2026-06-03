package com.shopconnect.backend.notification.service;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class SmsService {

    @Value("${twilio.account-sid:}")
    private String accountSid;

    @Value("${twilio.auth-token:}")
    private String authToken;

    @Value("${twilio.from-number:+15551234567}")
    private String fromNumber;

    private boolean twilioEnabled = false;

    @PostConstruct
    public void init() {
        if (!accountSid.isBlank() && !authToken.isBlank()) {
            Twilio.init(accountSid, authToken);
            twilioEnabled = true;
            log.info("Twilio SMS service initialised");
        } else {
            log.warn("Twilio credentials not configured – SMS will be logged only");
        }
    }

    public void sendSms(String phoneNumber, String message) {
        if (!twilioEnabled) {
            log.info("[SMS MOCK] to={} message={}", phoneNumber, message);
            return;
        }
        try {
            Message.creator(new PhoneNumber(phoneNumber),
                            new PhoneNumber(fromNumber),
                            message)
                   .create();
            log.info("SMS sent to {}", phoneNumber);
        } catch (Exception e) {
            log.error("SMS send failed to {}: {}", phoneNumber, e.getMessage());
            throw new RuntimeException("SMS send failed", e);
        }
    }

    public void sendOtp(String phoneNumber, String otp) {
        String message = String.format("Votre code de vérification : %s\nValable 15 minutes.", otp);
        sendSms(phoneNumber, message);
    }
}
