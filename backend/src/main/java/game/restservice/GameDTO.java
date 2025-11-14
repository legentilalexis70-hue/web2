package game.restservice;

import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;

import org.hibernate.annotations.Entity;
import org.springframework.data.annotation.Id;



@Entity
public class GameDTO {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private String name;
    private TileModel[][] mapGrid;
    private int score;
    private int turn;


    public String getname(){
        return this.name;
    }
}
