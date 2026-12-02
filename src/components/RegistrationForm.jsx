import FormField from "./FormField"
import SelectField from "./SelectField"
import CheckboxGroup from "./CheckboxGroup"

function RegistrationForm({
    formData,
    errors,
    onChange,
    onInterestsChange,
    onSubmit
}) {
    return (
        <section className="registration-block">
            <h2>Create an account</h2>
            <form onSubmit={onSubmit} className="form" noValidate>
                <div className="from__content">
                    <FormField
                        label="First name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={onChange}
                        error={errors.firstName}
                        placeholder="Enter first name"
                    />
                    <FormField
                        label="Last name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={onChange}
                        error={errors.lastName}
                        placeholder="Enter last name"
                    />
                    <FormField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={onChange}
                        error={errors.email}
                        placeholder="Enter email"
                    />
                    <FormField
                        label="Phone number"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={onChange}
                        error={errors.phone}
                        placeholder="+7 777 777 77 77"
                    />
                    <FormField
                        label="Date of Birth"
                        name="birthDate"
                        type="date"
                        value={formData.birthDate}
                        onChange={onChange}
                        error={errors.birthDate}
                    />

                    <SelectField
                        label="Gender"
                        name="gender"
                        value={formData.gender}
                        onChange={onChange}
                        error={errors.gender}
                        options={["Male", "Female"]}
                    />

                    <SelectField
                        label="Country"
                        name="country"
                        value={formData.country}
                        onChange={onChange}
                        error={errors.country}
                        options={[
                            "Kazakhstan",
                            "China",
                            "USA",
                            "Germany",
                            "France",
                            "Japan",
                            "Other"
                        ]}
                    />
                </div>
                <div className="password-block">
                    <FormField
                        label="Password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={onChange}
                        error={errors.password}
                        placeholder="Create password"
                    />

                    <FormField
                        label="Confirm Password"
                        name="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={onChange}
                        error={errors.confirmPassword}
                        placeholder="Repeat password"
                    />
                </div>
                <CheckboxGroup
                    selected={formData.interests}
                    onChange={onInterestsChange}
                />

                <div className="terms-block">
                    <label className="terms-label">
                        <input
                            type="checkbox"
                            name="terms"
                            checked={formData.terms}
                            onChange={onChange}
                        />
                        <span>I agree to the terms</span>
                    </label>
                    {errors.terms && <p className="error__message">{errors.terms}</p>}
                </div>

                <button type="submit">Create Account</button>
            </form>
        </section>
    )
}
export default RegistrationForm