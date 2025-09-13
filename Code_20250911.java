package com.example.onlineexam.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

/**
 * Spring Security配置（处理密码加密、接口访问权限）
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // 关闭CSRF（前后端分离项目无需开启）
                .csrf(csrf -> csrf.disable())
                // 配置接口访问权限
                .authorizeHttpRequests(auth -> auth
                        // 放行登录接口（所有人可访问）
                        .requestMatchers("/api/auth/login").permitAll()
                        // 其他接口需登录（后续可细化权限，如教师接口仅教师访问）
                        .anyRequest().authenticated()
                );
        return http.build();
    }

    // 配置密码加密器（数据库存储加密后的密码，登录时用此工具匹配）
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}