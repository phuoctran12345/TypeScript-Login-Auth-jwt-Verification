import React, { useState, type ChangeEvent } from 'react'
import { Container, Row, Col, Alert } from 'react-bootstrap'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { emailRegex, passwordRegex } from '../../Utils/Validation'
import toast from 'react-hot-toast'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import axios from 'axios'


function Signup() {
    const [userDetails, setUserDetails] = useState({
        username: "",
        password: "",
        email: ""
    })

    const [showPassword, setShowPassword] = useState(false);

    function handleLogin(event: ChangeEvent<HTMLInputElement>): void {
        const { name, value } = event.target;
        // console.log(name, value);

        setUserDetails((prev) => ({
            ...prev,
            [name]: value,
        }));

        console.log(`Username: ${userDetails.username}  + Email: ${userDetails.email}  `);
    }

    // hanle behavior action eye contact
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);      // đổi liên tục giữa true và false state của toggle
    };

    const handleSignup = async () => {

        if (!userDetails.username) {
            toast.error("Please enter username");
            return;
        }

        if (!emailRegex.test(userDetails.email)) {
            toast.error("Please enter a valid email address");
            return;
        }
        if (!passwordRegex.test(userDetails.password)) {
            toast.error("Password must be at least 8 characters with number and special character");
            return;
        };


        try {
            const response = await axios.post("http://localhost:3000/user/register", userDetails);
            console.log(response);


            toast.success(response.data.message);
        } catch (error: any) {

            toast.error(error.response.data.message);
            console.log(error);
        }
        toast.success("FORM SUBMITTED");
    }


    return (
        <Container fluid style={{ marginTop: '150px' }}>
            <Card className='text-black  m-5' style={{ borderRadius: '25px' }}>
                <Card.Body >
                    <Row>
                        <Col md='10' lg='6' className='order-2 order-lg-1 d-flex flex-column align-items-center'>

                            <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Sign up</p>

                            <div className="d-flex flex-row align-items-center mb-4 w-100">
                                <i className="bi bi-person fs-3 me-3" />
                                <Form.Control placeholder='Enter Your Name' id='form1' type='text' className='w-100'
                                    name='username'
                                    value={userDetails.username}
                                    onChange={handleLogin}
                                />
                            </div>

                            <div className="d-flex flex-row align-items-center mb-4 w-100">
                                <i className="bi bi-envelope fs-3 me-3" />
                                <Form.Control placeholder='Enter Your Email' id='form2' type='email'
                                    name='email'
                                    value={userDetails.email}
                                    onChange={handleLogin}
                                />
                            </div>

                            <div className="d-flex flex-row align-items-center mb-4 w-100 position-relative">
                                <i className="bi bi-lock fs-3 me-3" />
                                <Form.Control
                                    placeholder='Password'
                                    id='form3'
                                    type={showPassword ? 'text' : 'password'}
                                    name='password'
                                    value={userDetails.password}
                                    onChange={handleLogin}
                                />
                                <div
                                    className="position-absolute end-0 top-50 translate-middle-y me-3"
                                    style={{ cursor: 'pointer' }}
                                    onClick={togglePasswordVisibility}
                                >
                                    <FontAwesomeIcon
                                        icon={showPassword ? faEyeSlash : faEye}
                                        className="text-muted"
                                    />
                                </div>
                            </div>

                            {/* <div className="d-flex flex-row align-items-center mb-4 w-100">
                                <i className="bi bi-key fs-3 me-3" />
                                <Form.Control placeholder='Repeat your password' id='form4' type='password' />
                            </div> */}

                            <Alert.Link href="/login">Already have an account? Login</Alert.Link>

                            <Button onClick={handleSignup} className='mb-4' size='lg'>Signup</Button>

                        </Col>

                        <Col md='10' lg='6' className='order-1 order-lg-2 d-flex align-items-center justify-content-center'>
                            <img src='https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp' className='img-fluid' alt='signup' />
                        </Col>

                    </Row>
                </Card.Body>
            </Card>

        </Container>
    );
}

export default Signup;