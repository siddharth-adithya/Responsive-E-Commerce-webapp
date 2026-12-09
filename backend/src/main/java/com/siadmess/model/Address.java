package com.siadmess.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "addresses")
public class Address {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private User user;

    private String fullName;
    private String phone;
    private String hostelBlockOrRoom;
    private String street;
    private String city;
    private String state;
    private String postalCode;
    private Boolean isDefault = false;

    public Address() {}

    public Address(String fullName, String phone, String hostelBlockOrRoom, String street, String city, String state, String postalCode) {
        this.fullName = fullName;
        this.phone = phone;
        this.hostelBlockOrRoom = hostelBlockOrRoom;
        this.street = street;
        this.city = city;
        this.state = state;
        this.postalCode = postalCode;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getHostelBlockOrRoom() { return hostelBlockOrRoom; }
    public void setHostelBlockOrRoom(String hostelBlockOrRoom) { this.hostelBlockOrRoom = hostelBlockOrRoom; }

    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getPostalCode() { return postalCode; }
    public void setPostalCode(String postalCode) { this.postalCode = postalCode; }

    public Boolean getIsDefault() { return isDefault; }
    public void setIsDefault(Boolean isDefault) { this.isDefault = isDefault; }
}
