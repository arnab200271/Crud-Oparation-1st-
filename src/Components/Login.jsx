import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import "../Css/Style.css";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { log_user } from "../Redux/Slice/Slice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  let form = useForm();
  let navigate = useNavigate()
  let { register, handleSubmit, formState } = form;
  let { users, isLoading, error } = useSelector((state) => state.reg);
  let dispatch = useDispatch();
  let submiHandeler = (data) => {
    console.log("formdata",data)
    let submissonData = {
      email: data.email,
      password: data.password,
    };
    console.log("submissondata",submissonData)
    dispatch(log_user(submissonData))
    .then((res)=>{
        console.log("Subimsson sucsessfuly",res)
        alert("Submisson Done")
        localStorage.setItem("Auth-access",res.payload.access_token)
        localStorage.setItem("Auth-refres",res.payload.refresh_token)
        navigate("/logout")
    })
    .catch((error)=>{
        console.log("Somthing wrong try agin !",error)
    })
  };
  return (
    <div className="login-box">
      <Container className="mt-5 w-100">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card>
              <Card.Header className="text-center">User Form</Card.Header>
              <Card.Body>
                <Form onSubmit={handleSubmit(submiHandeler)}>
                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" {...register("email",{
                        required:{
                            value:true,
                            message:"email is required"
                        }
                    })}/>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password"{...register("password",{
                        required:{
                            value:true,
                            message:"password is required"
                        }
                    })} />
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100">
                    Submit
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
