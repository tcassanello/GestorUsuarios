import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { createUser } from "../features/users/usersSlice";

export default function UserForm() {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.users);

  const [name, setName] = useState("");
  const [job, setJob] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    job: "",
    submit: "",
  });

  const [success, setSuccess] = useState(""); // ← mensaje de éxito

  const isLoading = status === "loading";

  const validate = () => {
    const newErrors = { name: "", job: "", submit: "" };
    let isValid = true;

    if (!name.trim()) {
      newErrors.name = "El nombre es obligatorio.";
      isValid = false;
    }
    if (!job.trim()) {
      newErrors.job = "El puesto es obligatorio.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    dispatch(createUser({ name, job }))
      .then((action) => {
        if (action.type.endsWith("fulfilled")) {
          setSuccess("Usuario creado exitosamente");

          setName("");
          setJob("");

          setErrors({ name: "", job: "", submit: "" });

          setTimeout(() => setSuccess(""), 3000);
        } else {
          setErrors({
            ...errors,
            submit: "Error al crear usuario. Intente nuevamente.",
          });
        }
      });
  };

  return (
    <View style={styles.form}>
      <Text style={styles.title}>Crear usuario</Text>

      {success ? (
        <Text style={styles.successText}>{success}</Text>
      ) : null}

      {errors.submit ? (
        <Text style={styles.errorText}>{errors.submit}</Text>
      ) : null}

      <TextInput
        style={[styles.input, errors.name ? styles.inputError : null]}
        placeholder="Nombre"
        value={name}
        onChangeText={(text) => {
          setName(text);
          if (errors.name) setErrors({ ...errors, name: "" });
        }}
      />
      {errors.name ? (
        <Text style={styles.errorText}>{errors.name}</Text>
      ) : null}

      <TextInput
        style={[styles.input, errors.job ? styles.inputError : null]}
        placeholder="Puesto"
        value={job}
        onChangeText={(text) => {
          setJob(text);
          if (errors.job) setErrors({ ...errors, job: "" });
        }}
      />
      {errors.job ? (
        <Text style={styles.errorText}>{errors.job}</Text>
      ) : null}

      <Button
        title={isLoading ? "Enviando..." : "Crear usuario"}
        onPress={handleSubmit}
        disabled={isLoading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginVertical: 6,
  },
  inputError: {
    borderColor: "red",
  },
  errorText: {
    color: "red",
    marginBottom: 4,
    fontSize: 13,
  },
  successText: {
    color: "green",
    fontWeight: "bold",
    marginBottom: 8,
    fontSize: 14,
  },
});
