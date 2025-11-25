package game;

import game.TileDTO;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import javax.persistence.AttributeConverter;
import javax.persistence.Converter;
import java.io.IOException;
import java.util.List;

// The types are: <Java Type, Database Type>
@Converter
public class MapGridToStringConverter implements AttributeConverter<List<List<TileDTO>>, String>{
    // Use a thread-safe ObjectMapper instance
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public String convertToDatabaseColumn(List<List<TileDTO>> attribute) {
        if (attribute == null) {
            return null;
        }
        try {
            return objectMapper.writeValueAsString(attribute);
        } catch (JsonProcessingException e) {
            // In a real application, log this error
            throw new RuntimeException("Error converting List<List<TileDTO>> to JSON String", e);
        }
    }

    @Override
    public List<List<TileDTO>> convertToEntityAttribute(String dbData) {
        if (dbData == null) {
            return null;
        }
        try {
            // Note: The TypeReference helps Jackson correctly deserialize the complex generic type.
            return objectMapper.readValue(dbData, new com.fasterxml.jackson.core.type.TypeReference<List<List<TileDTO>>>() {});
        } catch (IOException e) {
            // In a real application, log this error
            throw new RuntimeException("Error converting JSON String to List<List<TileDTO>>", e);
        }
    }
}
