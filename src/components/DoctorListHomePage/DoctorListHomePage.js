import { Component } from 'react';
import { Link } from 'react-router-dom';
import { CardWrapper, Container, MainHeading, ViewProfileBtn, SearchInput, FlexDiv, Card, DoctorImage, SearchInputDiv, CardDetails, DocName, DocSpecialization, DocStatus } from './DoctorListStyles';

class DoctorListHomePage extends Component {
  state = {
    doctors: [],
    search: ''
  };

  componentDidMount() {
    fetch('/data/doctors.json')
      .then(res => res.json())
      .then(data => this.setState({ doctors: data }));
  }

  handleSearch = (e) => {
    this.setState({ search: e.target.value });
  };

  render() {
  const { doctors, search } = this.state;
  const filtered = doctors.filter(docto =>
    docto.name.toLowerCase().includes(search.toLowerCase()) ||
    docto.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container>
      <MainHeading>Find a Doctor</MainHeading>
      <SearchInputDiv>
        <SearchInput
          placeholder="Search by name or specialization"
          value={search}
          onChange={this.handleSearch}
        />
      </SearchInputDiv>

      <CardWrapper className="row">
        {filtered.map(doc => (
          <FlexDiv key={doc.id} className="col-md-4">
            <Card>
              <DoctorImage src={doc.image} alt={doc.name} />
              <CardDetails>
                <DocName>{doc.name}</DocName>
                <DocSpecialization>{doc.specialization}</DocSpecialization>
                <DocStatus><strong>Status:</strong> {doc.availability}</DocStatus>
                <ViewProfileBtn>
                  <Link to={`/doctor/${doc.id}`} className="btn btn-primary">View Profile</Link>
                </ViewProfileBtn>
              </CardDetails>
            </Card>
          </FlexDiv>
        ))}
      </CardWrapper>
    </Container>
  );
}

}

export default DoctorListHomePage;
