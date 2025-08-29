import React, { useState, type ChangeEvent } from 'react'
import { Container, Row, Col, Alert, Button } from 'react-bootstrap'
import Card from 'react-bootstrap/Card'
// import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { emailRegex, passwordRegex } from '../../Utils/Validation'
import toast from 'react-hot-toast'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import styles from './Login.module.css'
import axios from 'axios'

function Login() {
    const [userDetails, setUserDetails] = useState({
        username: "",
        password: "",
        email: ""
    })

    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {

        if (!emailRegex.test(userDetails.email)) {
            toast.error("Please enter a valid email address");
            return;
        }
        if (!passwordRegex.test(userDetails.password)) {
            toast.error("Password must be at least 8 characters with number and special character");
            return;
        };


        try {
            const response = await axios.post(
                `${import.meta.env.ITE_BASE_SERVER_URL}/user/login`,
                userDetails
            );
            console.log(response);

            toast.success(response.data.message);                                           // dùng npm toast để render lên ui thay vì console.log
            



        } catch (error: any) {                                                              // dùng any để chấp luôn mọi kiểu dữ liệu 
            toast.error(error.register)
            console.log(error);
        }

        console.log(`Username: ${userDetails.username}  + Email: ${userDetails.email}  `);
    }

    // hanle behavior action eye contact
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);      // đổi liên tục giữa true và false state của toggle
    };


    // Removed jQuery usage as it is not recommended in React components.


    const handleSignup = () => {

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

        toast.success("FORM SUBMITTED");
    }


    return (
        <Container fluid style={{ marginTop: '150px' }}>
            <Card className='text-black  m-5' style={{ borderRadius: '25px' }}>
                <Card.Body >
                    <Row>
                        <Col md='10' lg='6' className='order-2 order-lg-1 d-flex flex-column align-items-center'>

                            <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">Login</p>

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
                            <Row>
                                <Alert.Link href="/signup">Already have an account? signup</Alert.Link>
                                <Alert.Link href="/forget-password">Forget Password</Alert.Link>
                            </Row>

                            <div onTouchStart={() => { }}>
                                <div className={styles.button}>
                                    <a href="/" onClick={handleSignup} >Login</a>
                                </div>
                            </div>

                            <Row>
                                <div style={{ marginTop: '20px' }}>
                                    <a className="google-btn w-100 text-decoration-none"
                                        href="https://accounts.google.com/o/oauth2/auth?scope=email%20profile&redirect_uri=http://localhost:8080/TestFull/login-google&response_type=code&client_id=20308864160-adugjk9b6q5m259igej77ho5lr1lffrq.apps.googleusercontent.com&approval_prompt=force">
                                        <img src="https://www.google.com/favicon.ico" alt="Google" />
                                        Login With Google
                                    </a>
                                </div>


                                <div style={{ marginTop: '20px' }}>
                                    <a
                                        className="google-btn w-30 text-decoration-none"
                                        href={`https://www.facebook.com/v19.0/dialog/oauth?client_id=YOUR_FACEBOOK_APP_ID&redirect_uri=${encodeURIComponent('http://localhost:8080/TestFull/login-facebook')}&scope=email,public_profile&response_type=code&state=YOUR_CSRF_TOKEN`}
                                    >
                                        <img src="https://www.facebook.com/favicon.ico" alt="Facebook" style={{ width: '30px ', height: '32px', margin: '2px' }} />
                                        Login With Facebook
                                    </a>
                                </div>
                            </Row>


                        </Col>

                        <Col md='10' lg='6' className='order-1 order-lg-2 d-flex align-items-center justify-content-center'>
                            <img src='https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp' className='img-fluid' alt='signup' />
                        </Col>

                    </Row>
                </Card.Body>
            </Card >

        </Container >
    );
}

export default Login;