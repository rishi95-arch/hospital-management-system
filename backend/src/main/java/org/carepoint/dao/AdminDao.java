package org.carepoint.dao;

import org.carepoint.config.ConnectionProvider;
import org.carepoint.config.DatabaseConnection;
import org.carepoint.model.Admin;

import java.sql.*;

public class AdminDao {
    private final ConnectionProvider connections;
    public AdminDao(){this(DatabaseConnection::getConnection);}
    public AdminDao(ConnectionProvider connections){this.connections=connections;}
    public Admin findByUsername(String username)throws SQLException{
        String q="SELECT admin_id,username,password_hash,display_name,is_active FROM admin_users WHERE username=? AND is_active=TRUE";
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement(q)){s.setString(1,username);try(ResultSet r=s.executeQuery()){
            return r.next()?new Admin(r.getInt("admin_id"),r.getString("username"),r.getString("password_hash"),r.getString("display_name"),r.getBoolean("is_active")):null;
        }}
    }
    public boolean exists()throws SQLException{
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement("SELECT 1 FROM admin_users LIMIT 1");ResultSet r=s.executeQuery()){return r.next();}
    }
    public void create(String username,String hash,String displayName)throws SQLException{
        try(Connection c=connections.getConnection();PreparedStatement s=c.prepareStatement("INSERT INTO admin_users(username,password_hash,display_name) VALUES(?,?,?)")){s.setString(1,username);s.setString(2,hash);s.setString(3,displayName);s.executeUpdate();}
    }
}
