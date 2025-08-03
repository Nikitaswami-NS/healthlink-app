import { Component } from 'react';
import { FormPage, FormContainer, Field, Label, Input, SubmitButton } from './BookAppointmentStyles';

class BookAppointment extends Component {
  state = {
    name: '',
    email: '',
    datetime: '',
    submitted: false
  };

  handleChange = (eachItem) => {
    this.setState({ [eachItem.target.name]: eachItem.target.value });
  };

  handleSubmit = (eachItem) => {
    eachItem.preventDefault();
    const { name, email, datetime } = this.state;

    if (!name || !email || !datetime) {
      alert('Please fill in all fields');
      return;
    }

    this.setState({ submitted: true });
  };

  render() {
    const { name, email, datetime, submitted } = this.state;
    const id = window.location.pathname.split('/')[2]; // fallback if avoiding useParams

    return (
      <FormPage>
        <FormContainer onSubmit={this.handleSubmit}>
          <h3>
            {submitted
              ? `Appointment booked successfully for ${name}!`
              : `Book Appointment with Doctor #${id}`}
          </h3>

          {!submitted && (
            <>
              <Field>
                <Label>Name</Label>
                <Input
                  type="text"
                  name="name"
                  value={name}
                  onChange={this.handleChange}
                  required
                />
              </Field>
              <Field>
                <Label>Email</Label>
                <Input
                  type="email"
                  name="email"
                  value={email}
                  onChange={this.handleChange}
                  required
                />
              </Field>
              <Field>
                <Label>Date & Time</Label>
                <Input
                  type="datetime-local"
                  name="datetime"
                  value={datetime}
                  onChange={this.handleChange}
                  required
                />
              </Field>
              <SubmitButton type="submit">Submit</SubmitButton>
            </>
          )}
        </FormContainer>
      </FormPage>
    );
  }
}

export default BookAppointment;
