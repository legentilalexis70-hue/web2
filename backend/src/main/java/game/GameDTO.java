package game;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;

import org.hibernate.annotations.Entity;




@Entity
public class GameDTO {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private String name;
    @Column(columnDefinition = "TEXT")
    private String Mapgrid;
    private int score;
    private int turn;

    public GameDTO(String n, String map, int s, int t) {
        this.Mapgrid = map;
        this.name = n;
        this.score = s;
        this.turn = t;
    }

    public GameDTO() {
        this.Mapgrid = "";
        this.name = "";
        this.score = 0;
        this.turn = 0;
    }


    public String getname(){
        return this.name;
    }
}
