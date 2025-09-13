import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Editall,
  get_userlist,
  logout_user,
  strems_add,
  update_description,
} from "../Redux/Slice/Slice";
import { useNavigate } from "react-router-dom";
import { Button, Card, Container, Table, Form } from "react-bootstrap";
import { jwtDecode } from "jwt-decode";
import { useForm } from "react-hook-form";
import { useState } from "react";
const Logout = () => {
  let form = useForm();
  let { register, reset, handleSubmit, setValue, formState } = form;
  let { errors } = formState;
  let { users, userList, isLoading, error } = useSelector((state) => state.reg);
  let [editDescripton, seteditDescription] = useState({});
  let [edidata, seteditdata] = useState(null);
  // console.log("logout users",users)
  console.log("Userlist value", userList);
  let dispatch = useDispatch();
  let navigate = useNavigate();
  const token = localStorage.getItem("Auth-access");
  let userdata = null;
  if (token) {
    userdata = jwtDecode(token);
    console.log("Decode jwt", userdata);
  }
  useEffect(() => {
    if (token) {
      dispatch(get_userlist());
    }
  }, [dispatch, token]);
  const stremAdd = (data) => {
    if (userdata?.role !== "professor") {
      alert("Only Professor can add strems");
      return;
    }
    let formdata = new FormData();
    formdata.append("name", data.name);
    formdata.append("description", data.description);
    formdata.append("image", data.image[0]);
    dispatch(strems_add(formdata));
    reset();
  };
  const startEdit = (stream) => {
    seteditdata(stream.id);
    setValue("name", stream.name);
    setValue("description", stream.description);
  };
  let handleEditsubmit = (data) => {
    if (userdata.role === "professor") {
      let formdata = new FormData();
      formdata.append("name", data.name);
      formdata.append("description", data.description);
      formdata.append("image", data.image[0]);
      dispatch(Editall({ id: edidata, data: formdata }));
      seteditdata(null);
      reset();
      return;
    }
  };
  const handlelogout = () => {
    dispatch(logout_user()).then(() => {
      localStorage.removeItem("Auth-access");
      localStorage.removeItem("Auth-refres");
      navigate("/login");
    });
  };
  const handleDescriponupdate = (id, newDescription) => {
    if (userdata.role === "professor") {
      return dispatch(
        update_description({
          id: id,
          data: { description: newDescription },
        })
      );
    }
  };
  return (
    <div className="logout-container">
      <Container className="mt-5">
        <Card className="p-4">
          <h3 className="mb-4">Profile Details</h3>

          <Table striped bordered hover>
            <tbody>
              <tr>
                <th>Username</th>
                <td>{userdata?.username || "User"}</td>
              </tr>
              <tr>
                <th>Email</th>
                <td>{userdata?.email || "Not available"}</td>
              </tr>
              <tr>
                <th>Role</th>
                <td>{userdata?.role || "N/A"}</td>
              </tr>
            </tbody>
          </Table>

          {token && (
            <Button variant="danger" onClick={handlelogout}>
              Logout
            </Button>
          )}
        </Card>
        {/* <Userlist table====> */}
        <Card className="p-4 mt-4">
          <h4>User List</h4>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-danger">{error}</p>
          ) : (
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Image</th>
                  <th>Update Description</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(userList) &&
                  userList.map((stream) => (
                    <tr key={stream.id}>
                      <td>{stream?.id}</td>
                      <td>{stream.name}</td>
                      <td>
                        <Form.Control
                          type="text"
                          defaultValue={stream.description}
                          onChange={(e) =>
                            seteditDescription({
                              ...editDescripton,
                              [stream.id]: e.target.value,
                            })
                          }
                        />
                      </td>

                      <td>
                        <img src={stream.image} alt={stream.name} width={50} />
                      </td>
                      <td>
                        <Button
                          variant="warning"
                          onClick={() =>
                            handleDescriponupdate(
                              stream.id,
                              editDescripton[stream.id] || stream.description
                            )
                          }
                        >
                          Update description
                        </Button>
                      </td>
                      <td>
                        <Button
                          variant="info"
                          onClick={() => startEdit(stream)}
                        >
                          Edit
                        </Button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </Table>
          )}
        </Card>
        {/* /strems addd */}
        {userdata?.role === "professor" && (
          <Card className="p-4 mt-4">
            <h4>Add New Stream</h4>
            <Form onSubmit={handleSubmit(stremAdd)}>
              <Form.Group className="mb-3">
                <Form.Label>Stream Name</Form.Label>
                <Form.Control
                  type="text"
                  {...register("name", {
                    required: {
                      value: true,
                      message: "Stream Name is required",
                    },
                  })}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Stream Description</Form.Label>
                <Form.Control
                  type="text"
                  {...register("description", {
                    required: {
                      value: true,
                      message: "descriptions is required",
                    },
                  })}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Image URL</Form.Label>
                <Form.Control
                  type="file"
                  {...register("image", {
                    required: {
                      value: true,
                      message: "image is required",
                    },
                  })}
                />
              </Form.Group>

              <Button type="submit">Add Stream</Button>
            </Form>
          </Card>
        )}
        {edidata && (
          <Card className="p-4 mt-4">
            <h4>Edit Stream</h4>
            <Form onSubmit={handleSubmit(handleEditsubmit)}>
              <Form.Group className="mb-3">
                <Form.Label>Stream Name</Form.Label>
                <Form.Control
                  type="text"
                  {...register("name", { required: true })}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  type="text"
                  {...register("description", { required: true })}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Image</Form.Label>
                <Form.Control type="file" {...register("image")} />
              </Form.Group>

              <Button type="submit" variant="success">
                Save Changes
              </Button>
              <Button
                variant="secondary"
                className="ms-2"
                onClick={() => seteditdata(null)}
              >
                Cancel
              </Button>
            </Form>
          </Card>
        )}
      </Container>
    </div>
  );
};

export default Logout;
