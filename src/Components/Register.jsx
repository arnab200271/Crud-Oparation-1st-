import React, { useEffect } from "react";
import { Container, Form, Button } from "react-bootstrap";
import "../Css/Style.css";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { reg_user } from "../Redux/Slice/Slice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  let form = useForm();
  let navigate = useNavigate();
  let { register, handleSubmit, formState } = form;
  let { errors } = formState;
  let { users, isLoading, error } = useSelector((state) => state.reg);
  let dispatch = useDispatch();
  let submitHandeler = (data) => {
    // console.log("FormData", data);
    let submissondata = {
      first_name: data.firstname,
      last_name: data.lastname,
      username: data.username,
      email: data.email,
      password: data.password,
      password_confirm: data.confirmpassword,
      role: data.role,
    };
    // console.log("userdata", submissondata);
    dispatch(reg_user(submissondata))
      .then((res) => {
        alert("Registration done", res);
        navigate("/login")
      })
      .catch((error) => {
        console.log("somthing wrong", error);
      });
  };

  return (
    <div className="main-box">
      <Container>
        <Form onSubmit={handleSubmit(submitHandeler)}>
          <Form.Group className="mb-3" controlId="formBasicFirstname">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your firstname"
              {...register("firstname", {
                required: {
                  value: true,
                  message: "firstname is required",
                },
              })}
            />
            {/* <Form.Text className="text-muted">
              We'll never share your email with anyone else.
            </Form.Text> */}
          </Form.Group>

          <Form.Group className="mb-3" controlId="formlastname">
            <Form.Label>Lastname</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your lastname"
              {...register("lastname", {
                required: {
                  value: true,
                  message: "last is required",
                },
              })}
            />
          </Form.Group>
          {/* <=====Username=====> */}
          <Form.Group className="mb-3" controlId="formusername">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="username"
              {...register("username", {
                required: {
                  value: true,
                  message: "username is required",
                },
              })}
            />
            {/* <=====Username=====> */}
          </Form.Group>
          <Form.Group className="mb-3" controlId="formlBasicEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: {
                  value: true,
                  message: "email is required",
                },
              })}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formlBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: {
                  value: true,
                  message: "password is required",
                },
              })}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formlBasicPassword">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Confirm Password"
              {...register("confirmpassword", {
                required: {
                  value: true,
                  message: "confirmpassword is required",
                },
              })}
            />
          </Form.Group>
          <Form.Select
            aria-label="Default select example"
            {...register("role", {
              required: {
                value: true,

                message: "Role is required",
              },
            })}
          >
            <option value="professor">Professor</option>
            <option value="student">Student</option>
          </Form.Select>
          <Button variant="primary" type="submit" className="mb-4 mt-4">
            Submit
          </Button>
        </Form>
      </Container>
    </div>
  );
};

export default Register;
