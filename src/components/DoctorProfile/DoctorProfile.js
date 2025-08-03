import { Component } from 'react';
import { DoctorName, ProfileContainer, Info, BookButton, InfoText } from './DoctorProfileStyles';

class DoctorProfile extends Component {
  state = {
    doctor: null
  };

  componentDidMount() {
    const id = parseInt(window.location.pathname.split('/')[2]); 

    fetch('/data/doctors.json')
      .then(res => res.json())
      .then(data => {
        const doctor = data.find(docot => docot.id === id);
        this.setState({ doctor });
      });
  }

  handleBook = () => {
    const id = window.location.pathname.split('/')[2];
    window.location.href = `/doctor/${id}/book`;
  };

  render() {
    const { doctor } = this.state;

    return (
      <ProfileContainer>
        {doctor ? (
          <Info>
            <DoctorName>{doctor.name}</DoctorName>
            <InfoText><strong>Specialization:</strong> {doctor.specialization}</InfoText>
            <InfoText><strong>Status:</strong> {doctor.availability}</InfoText>
            <InfoText><strong>Schedule:</strong> {doctor.schedule.length > 0 ? doctor.schedule.join(', ') : 'No available slots'}</InfoText>
            <InfoText><strong>About: </strong>
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </InfoText>
            <BookButton onClick={this.handleBook}>Book Appointment</BookButton>
          </Info>
        ) : (
          <p>Loading...</p>
        )}
      </ProfileContainer>
    );
  }
}

export default DoctorProfile;
